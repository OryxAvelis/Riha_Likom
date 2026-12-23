<?php
/**
 * Finds all PHP files that contain Arabic characters and prints file:line:content.
 */
$root = dirname(__DIR__);
$it   = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root));
$hits = [];
foreach ($it as $file) {
    if ($file->getExtension() !== 'php') continue;
    $path  = $file->getPathname();
    $lines = file($path, FILE_IGNORE_NEW_LINES);
    foreach ($lines as $n => $line) {
        if (preg_match('/[\x{0600}-\x{06FF}]/u', $line)) {
            $hits[] = sprintf("%-55s line %d: %s", str_replace($root . DIRECTORY_SEPARATOR, '', $path), $n + 1, trim($line));
        }
    }
}
if (!$hits) {
    echo "No Arabic text found in any PHP file.\n";
} else {
    echo count($hits) . " line(s) with Arabic text:\n\n";
    foreach ($hits as $h) echo $h . "\n";
}
