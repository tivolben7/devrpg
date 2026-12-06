<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SyncPushRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'operations' => ['required', 'array', 'max:100'],
            'operations.*.client_id' => ['required', 'string', 'max:64'],
            'operations.*.type' => ['required', 'string', 'max:60'],
            'operations.*.payload' => ['sometimes', 'array'],
        ];
    }
}
