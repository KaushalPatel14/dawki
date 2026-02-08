<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactMessage extends Mailable
{
    use Queueable, SerializesModels;

    public $cfName;
    public $cfEmail;
    public $cfPhone;
    public $cfSubject;
    public $cfMessage;

    /**
     * Create a new message instance.
     */
    public function __construct($data)
    {
        $this->cfName = $data['cfName'];
        $this->cfEmail = $data['cfEmail'];
        $this->cfPhone = $data['cfPhone'];
        $this->cfSubject = $data['cfSubject'] ?? 'No Subject';
        $this->cfMessage = $data['cfMessage'];
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Contact Form Submission: ' . $this->cfSubject,
            replyTo: [
                new \Illuminate\Mail\Mailables\Address($this->cfEmail, $this->cfName),
            ],
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.contact',
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
