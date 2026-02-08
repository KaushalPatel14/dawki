<!DOCTYPE html>
<html>
<head>
    <title>New Contact Message</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { padding: 20px; border: 1px solid #ddd; border-radius: 5px; max-width: 600px; }
        .header { font-size: 18px; font-weight: bold; margin-bottom: 20px; color: #4F46E5; }
        .field { margin-bottom: 10px; }
        .label { font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">New Contact Form Submission</div>
        
        <div class="field">
            <span class="label">Name:</span> {{ $cfName }}
        </div>
        
        <div class="field">
            <span class="label">Email:</span> {{ $cfEmail }}
        </div>
        
        <div class="field">
            <span class="label">Phone:</span> {{ $cfPhone }}
        </div>
        
        <div class="field">
            <span class="label">Subject:</span> {{ $cfSubject }}
        </div>
        
        <div class="field">
            <span class="label">Message:</span><br>
            {{ $cfMessage }}
        </div>
    </div>
</body>
</html>
