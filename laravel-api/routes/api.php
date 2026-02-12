<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProjectController;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('projects', ProjectController::class);

//Route::post('/projects', [ProjectController::class, 'createProject']);

// resources used :
// https://neon.com/guides/laravel-crud-api#implementing-crud-operations
// https://medium.com/@lynnebebet2/creating-a-simple-crud-api-in-laravel-d72dfe31da01

// https://laravel.com/docs/12.x/seeding
