<?php
namespace App\Http\Controllers;

use App\Models\Product;
use App\Http\Resources\ProductResource;
use App\Http\Requests\StoreProductRequest;
use Illuminate\Http\Request;
use App\Traits\HttpResponses;

class ProductController extends Controller
{
    use HttpResponses;

    public function index()
    {
        return $this->success(ProductResource::collection(Product::all()), 'Products retrieved successfully.');
    }

    public function show($id)
    {
        $product = Product::find($id);
        if (is_null($product)) {
            return $this->error([], 'Product not found.', 404);
        }
        return $this->success(new ProductResource($product), 'Product retrieved successfully.');
    }

    public function store(StoreProductRequest $request)
    {
        $validated = $request->validate([
            'name' => 'required|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'integer|min:0',
            'description' => 'nullable|string'
        ]);

        $product = Product::create($validated);
        return $this->success(new ProductResource($product), 'Product created successfully.');
    }

    public function update(Request $request, $id)
    {
        // Simple validation here for speed, or use a Request class
        $product = Product::find($id);
        if (is_null($product)) return $this->error([], 'Product not found.', 404);

        $product->update($request->all());
        return $this->success(new ProductResource($product), 'Product updated successfully.');
    }

    public function destroy($id)
    {
        $product = Product::find($id);
        if (is_null($product)) return $this->error([], 'Product not found.', 404);

        $product->delete();
        return $this->success([], 'Product deleted successfully.');
    }
}
