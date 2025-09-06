import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET /api/products - Get all products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')

    let whereClause: any = {}

    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (category) {
      whereClause.category = category
    }

    const products = await prisma.product.findMany({
      where: whereClause,
      include: {
        seller: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

// POST /api/products - Create a new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('Received product data:', body)
    
    const { title, description, category, subcategory, price, imageUrl, sellerId } = body

    // Validate required fields
    if (!title || !description || !category || !price) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Use provided sellerId or create a default seller for demo
    const finalSellerId = sellerId || 'demo-seller-1'

    console.log('Creating product with sellerId:', finalSellerId)

    const product = await prisma.product.create({
      data: {
        title,
        description,
        category,
        subcategory: subcategory || null,
        price: parseFloat(price),
        imageUrl: imageUrl || null,
        sellerId: finalSellerId,
        seller: {
          connectOrCreate: {
            where: { id: finalSellerId },
            create: {
              id: finalSellerId,
              name: 'Demo Seller',
              email: 'demo@ecofinds.com',
              password: 'demo123' // This would be hashed in a real app
            }
          }
        }
      },
      include: {
        seller: {
          select: {
            name: true
          }
        }
      }
    })

    console.log('Product created successfully:', product)
    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    console.error('Error details:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json({ 
      error: 'Failed to create product', 
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
