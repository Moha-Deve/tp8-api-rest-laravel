<?php

namespace App\Services;

use App\Models\Livre;
use Illuminate\Database\Eloquent\Collection;

class LivreService
{
    public function getAll(): Collection
    {
        return Livre::orderBy('id')->get();
    }

    public function findById(int $id): ?Livre
    {
        return Livre::find($id);
    }

    public function create(array $data): Livre
    {
        return Livre::create($data);
    }

    public function update(Livre $livre, array $data): Livre
    {
        $livre->update($data);

        return $livre->fresh();
    }

    public function delete(Livre $livre): void
    {
        $livre->delete();
    }
}