<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $presenceRules = $this->isMethod('put') ? ['required'] : ['sometimes', 'required'];

        return [
            'titre' => [...$presenceRules, 'string', 'max:255'],
            'auteur' => [...$presenceRules, 'string', 'max:150'],
            'prix' => [...$presenceRules, 'numeric', 'min:0'],
            'quantite' => [...$presenceRules, 'integer', 'min:0'],
        ];
    }
}
