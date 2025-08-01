<!DOCTYPE html>
<html>
<head>
    <title>Contact Form</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 40px;
        }

        form {
            max-width: 400px;
        }

        label {
            font-weight: bold;
        }

        input, textarea {
            width: 100%;
            padding: 8px;
            margin-top: 4px;
            margin-bottom: 10px;
            box-sizing: border-box;
        }

        .error {
            color: red;
            margin-bottom: 10px;
        }

        .success {
            color: green;
            margin-bottom: 15px;
        }

        button {
            padding: 10px 20px;
        }
    </style>
</head>
<body>

    <h2>Contact Form</h2>

    @if(session('success'))
        <p class="success">{{ session('success') }}</p>
    @endif

    @if ($errors->any())
        <div class="error">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form method="POST" action="/submit-form">
        @csrf

        <label for="name">Name:</label>
        <input type="text" name="name" value="{{ old('name') }}">
        @if ($errors->has('name'))
            <div class="error">{{ $errors->first('name') }}</div>
        @endif

        <label for="email">Email:</label>
        <input type="email" name="email" value="{{ old('email') }}">
        @if ($errors->has('email'))
            <div class="error">{{ $errors->first('email') }}</div>
        @endif

        <label for="phone">Phone:</label>
        <input type="text" name="phone" value="{{ old('phone') }}">
        @if ($errors->has('phone'))
            <div class="error">{{ $errors->first('phone') }}</div>
        @endif

        <label for="message">Message:</label>
        <textarea name="message">{{ old('message') }}</textarea>
        @if ($errors->has('message'))
            <div class="error">{{ $errors->first('message') }}</div>
        @endif

        <button type="submit">Submit</button>
    </form>

</body>
</html>
