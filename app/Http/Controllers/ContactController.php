<?php

namespace App\Http\Controllers;

use App\Mail\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'cfName' => 'required|string|max:255',
            'cfEmail' => 'required|email|max:255',
            'cfPhone' => 'required|string|max:20',
            'cfSubject' => 'required|string',
            'cfMessage' => 'required|string',
        ]);

        Log::info('Contact Form Submitted', $validated);

        try {
            // Send email to the specified recipient
            Mail::to('dawkiinfotech@gmail.com')->send(new ContactMessage($validated));

            return back()->with('success', 'Your message has been sent successfully!');
        } catch (\Exception $e) {
            Log::error('Mail Error: ' . $e->getMessage());
            return back()->with('error', 'Something went wrong. Please try again later.');
        }
    }
}
