<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SubmitExerciseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'code' => ['required', 'array'],
            'code.html' => ['sometimes', 'nullable', 'string', 'max:60000'],
            'code.css' => ['sometimes', 'nullable', 'string', 'max:60000'],
            'code.js' => ['sometimes', 'nullable', 'string', 'max:60000'],
            'results' => ['required', 'array', 'min:1', 'max:40'],
            'results.*.id' => ['required', 'string', 'max:40'],
            'results.*.passed' => ['required', 'boolean'],
            'results.*.message' => ['sometimes', 'nullable', 'string', 'max:255'],
        ];
    }
}
