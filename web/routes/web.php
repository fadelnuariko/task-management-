<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'welcome', [
    'prototype' => config('prototype'),
])->name('prototype.home');

Route::view('/mobile', 'mobile.foundation', [
    'prototype' => config('prototype'),
])->name('prototype.mobile');
