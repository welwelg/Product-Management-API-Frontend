<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::insert([
        ['name' => 'Laptop', 'price' => 49999, 'stock' => 10],
        ['name' => 'Mouse', 'price' => 599, 'stock' => 30],
        ['name' => 'Keyboard', 'price' => 1299, 'stock' => 15],
    ]);
    }
}
