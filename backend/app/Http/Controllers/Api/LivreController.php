<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class LivreController extends Controller
{
    public function __construct(private readonly LivreService $livreService)
    {
    }

    public function index(): AnonymousResourceCollection
    {
        $livres = $this->livreService->getAll();

        return LivreResource::collection($livres);
    }

    public function store(StoreLivreRequest $request): JsonResponse
    {
        $livre = $this->livreService->create($request->validated());

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
    }

    public function show(int $id): LivreResource|JsonResponse
    {
        $livre = $this->livreService->findById($id);

        if (! $livre) {
            return response()->json([
                'message' => 'Livre introuvable.',
            ], 404);
        }

        return new LivreResource($livre);
    }

    public function update(UpdateLivreRequest $request, int $id): LivreResource|JsonResponse
    {
        $livre = $this->livreService->findById($id);

        if (! $livre) {
            return response()->json([
                'message' => 'Livre introuvable.',
            ], 404);
        }

        $updated = $this->livreService->update($livre, $request->validated());

        return new LivreResource($updated);
    }

    public function destroy(int $id): JsonResponse
    {
        $livre = $this->livreService->findById($id);

        if (! $livre) {
            return response()->json([
                'message' => 'Livre introuvable.',
            ], 404);
        }

        $this->livreService->delete($livre);

        return response()->json([
            'message' => 'Livre supprime avec succes.',
        ], 200);
    }
}