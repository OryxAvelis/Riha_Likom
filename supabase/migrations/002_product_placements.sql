-- Additive migration; does not modify existing product, customer, or order records.
begin;
create table if not exists public.storefront_layout (
  id integer primary key check(id=1),
  version bigint not null default 0 check(version>=0),
  home_order bigint[],
  shop_order bigint[],
  updated_at timestamptz not null default now(),
  updated_by uuid references public.admin_accounts(user_id) on delete set null,
  check(home_order IS NULL OR cardinality(home_order)<=4),
  check(shop_order IS NULL OR cardinality(shop_order)<=5000)
);
insert into public.storefront_layout(id) values(1) on conflict(id) do nothing;
alter table public.storefront_layout enable row level security;
revoke all on public.storefront_layout from public,anon,authenticated;
grant select,update on public.storefront_layout to service_role;

create or replace function public.riha_publish_layout(p_version bigint,p_home bigint[],p_shop bigint[],p_admin uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare current_layout public.storefront_layout%rowtype; product_id bigint; updated public.storefront_layout%rowtype;
begin
  if not exists(select 1 from public.admin_accounts where user_id=p_admin) then raise exception 'forbidden'; end if;
  select * into strict current_layout from public.storefront_layout where id=1 for update;
  if current_layout.version is distinct from p_version then raise exception 'stale_layout'; end if;
  if coalesce(cardinality(p_home),0)>4 or coalesce(cardinality(p_shop),0)>5000 then raise exception 'invalid_layout'; end if;
  if array_position(p_home,null) is not null or array_position(p_shop,null) is not null then raise exception 'invalid_layout'; end if;
  if (select count(distinct x) from unnest(p_home) x)<>cardinality(p_home)
     or (select count(distinct x) from unnest(p_shop) x)<>cardinality(p_shop) then raise exception 'duplicate_product'; end if;
  -- Lock product rows in deterministic order so a simultaneous archive cannot invalidate publication.
  for product_id in select distinct x from unnest(coalesce(p_home,'{}'::bigint[])||coalesce(p_shop,'{}'::bigint[])) x order by x loop
    perform 1 from public.products where id=product_id and is_active for share;
    if not found then raise exception 'invalid_product'; end if;
  end loop;
  update public.storefront_layout set home_order=p_home,shop_order=p_shop,version=version+1,updated_at=now(),updated_by=p_admin where id=1 returning * into updated;
  return jsonb_build_object('version',updated.version,'home_order',updated.home_order,'shop_order',updated.shop_order);
end $$;
revoke all on function public.riha_publish_layout(bigint,bigint[],bigint[],uuid) from public,anon,authenticated;
grant execute on function public.riha_publish_layout(bigint,bigint[],bigint[],uuid) to service_role;
commit;
