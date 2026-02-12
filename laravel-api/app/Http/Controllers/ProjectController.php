<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;
use Illuminate\Support\Facades\Validator;

class ProjectController extends Controller
{
    // GET /api/projects - List all projects
    public function index()
    {
        $projects = Project::with('user')->get();
        return response()->json($projects);
    }
    // POST /api/projects - Create a new project
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:projects|min:5',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date'
        ]);

        $project = Project::create([
            'name' => $request->name,
            'description' => $request->description,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date
        ]);

        $project = Project::find($project->id);
        if($project){
            return response(
                [
                    'message' => 'success',
                    'project' => $project,
                    'status' => 200
                ]
            );
        } else {
            return response(
                [
                    'message' => 'error',
                    'project' => 'project does not exist!',
                    'status' => 404
                ]
            );
        }
    } 

    // GET /api/projects/{id} - Show a single project
    public function show($id)
    {
        $project = Project::with('user')->find($id);
        if (!$project) {
            return response()->json(['message' => 'Project not found'], 404);
        }

        return response()->json($project);
    }

    // PUT/PATCH /api/projects/{id} - Update a project
    public function update(Request $request, $id)
    {
        $project = Project::find($id);

        if (!$project) {
            return response()->json(['message' => 'Project not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|min:5|unique:projects,name,' . $id,
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $project->update($request->all());
        return response()->json($project);
    }
    // DELETE /api/projects/{id} - Delete a project
    public function destroy($id)
    {
        $project = Project::find($id);

        if (!$project) {
            return response()->json(['message' => 'Project not found'], 404);
        }

        $project->delete();
        return response()->json(['message' => 'Project deleted successfully']);
    }
}
