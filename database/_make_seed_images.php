<?php
/**
 * Generates the seed product placeholder images (SVG) into uploads/products.
 * Dev-only helper; safe to delete after images exist. Not reachable via HTTP
 * because it lives in database/ which .htaccess denies.
 */
$dir = dirname(__DIR__) . '/uploads/products';
if (!is_dir($dir)) { mkdir($dir, 0755, true); }

$palette = [
    ['#3a2d1c', '#b98a2f'], ['#2c2214', '#c9a24a'], ['#241d16', '#d4af37'],
    ['#33261a', '#e0b64f'], ['#2a1f1f', '#b98a2f'], ['#26201c', '#cbb26a'],
    ['#1f1a15', '#d8b56b'], ['#2f2a1a', '#c9a24a'], ['#242418', '#d4af37'],
    ['#2d1f2a', '#c0789a'], ['#221f24', '#a3906b'], ['#1c2119', '#9bb07f'],
];
$labels = ['Oud','Oud','Oud','Ambre','Ambre','Musc','Musc','Floral','Jasmin','Rose','Encens','Encens'];

for ($i = 1; $i <= 12; $i++) {
    [$bg, $fg] = $palette[$i - 1];
    $svg = <<<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="$bg"/>
  <circle cx="200" cy="150" r="72" fill="none" stroke="$fg" stroke-width="6" opacity="0.8"/>
  <circle cx="200" cy="150" r="52" fill="none" stroke="$fg" stroke-width="3" opacity="0.5"/>
  <path d="M188 222h24l10 96h-44z" fill="$fg" opacity="0.9"/>
  <text x="200" y="348" font-family="Tahoma, Arial" font-size="30" fill="$fg" text-anchor="middle">{$labels[$i - 1]}</text>
</svg>
SVG;
    file_put_contents("$dir/seed-$i.svg", $svg);
}
echo "seed images written\n";
