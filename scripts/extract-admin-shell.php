<?php
$root=$argv[1];
function _admin_page(){return 'dashboard';}
function e($x){return htmlspecialchars((string)$x,ENT_QUOTES,'UTF-8');}
function db(){return new class{function query($s){return new class{function fetchColumn(){return 123456;}};}};}
function flash_take(){return [];}
$code=file_get_contents($root.'/Admin/_bootstrap.php');$start=strpos($code,'function admin_header(');$end=strpos($code,'/* ── Upload helpers');
eval(substr($code,$start,$end-$start));
$_SESSION=['admin_id'=>1,'admin_username'=>'RIHA_USERNAME'];
ob_start();admin_header('RIHA_TITLE',false);$header=ob_get_clean();
ob_start();admin_footer();$footer=ob_get_clean();
$_SESSION=[];
ob_start();admin_header('Connexion');$loginHeader=ob_get_clean();
ob_start();admin_footer();$loginFooter=ob_get_clean();
echo json_encode(compact('header','footer','loginHeader','loginFooter'),JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
