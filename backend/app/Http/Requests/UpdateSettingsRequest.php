<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateSettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'theme' => ['sometimes', Rule::in(['dark', 'light'])],
            'sidebarCollapsed' => ['sometimes', 'boolean'],
            'lessonFontSize' => ['sometimes', Rule::in(['normal', 'large'])],
            'motion' => ['sometimes', Rule::in(['full', 'reduced'])],
            'explanationMode' => ['sometimes', Rule::in(['standard', 'beginner'])],
        ];
    }
}
