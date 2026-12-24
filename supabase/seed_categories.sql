insert into public.categories(id,name,slug) values (1,'Oud','oud'),(2,'Ambre','amber'),(3,'Musc','musk'),(4,'Floral','floral'),(5,'Encens','bakhoor') on conflict do nothing;
select setval(pg_get_serial_sequence('public.categories','id'),coalesce((select max(id) from public.categories),1),true);
