<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        // Validate the form input
        $validated = $request->validate([
              'name' => 'required',
    'email' => 'required|email',
    'phone' => 'required|digits:10',
    'message' => 'required',
        ]);

        // Save to database
        Contact::create($validated);

        return redirect('/contact')->with('success', 'Form submitted successfully!');

    }
}
