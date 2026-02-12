<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Project;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        Project::create([
            'name' => 'Website Redesign',
            'description' => 'Complete overhaul of company website',
            'start_date' => '2024-01-15',
            'end_date' => '2024-06-30',
        ]);

        Project::create([
            'name' => 'Mobile App Development',
            'description' => 'iOS and Android app for customers',
            'start_date' => '2024-03-01',
            'end_date' => '2024-12-31',
        ]);

        Project::create([
            'name' => 'Database Migration',
            'description' => 'Migrate from MySQL to PostgreSQL',
            'start_date' => '2024-02-01',
            'end_date' => '2024-04-30',
        ]);
    }
}