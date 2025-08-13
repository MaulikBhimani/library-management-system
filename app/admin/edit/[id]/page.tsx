// app/admin/edit/[id]/page.tsx
import { UseractionEdit } from '@/app/action/UseractionDelete';
import { PrismaClient } from '@/app/generated/prisma';
import { redirect } from 'next/navigation';

const prisma = new PrismaClient();


export default async function EditBook({ params }: { params: { id: string } }) {

 const {id} = await params;
 const prisma = new PrismaClient();
  const book = await prisma.items.findUnique({where:{ItemId:parseInt(id)}});

  
  if (!book) {
    return <div className="p-4 text-red-500">Book not found</div>;
  }

  return (
    <div className="container py-4">
      <div className="col-md-8 mx-auto">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h3 className="fw-bold mb-4 text-center">✏ Edit Book</h3>

            <form action={UseractionEdit}>
              <div className="mb-3">
                {/* <input
                  type="hidden"
                  value={id}
                  name="ItemId"
                  defaultValue={book.ItemId}
                  className="form-control"
                /> */}

                <input type="hidden" id="ItemID" name='ItemID' value={id} className="form-control" />
              </div>

              
              <div className="mb-3">
                <label className="form-label">Book Title</label>
                <input
                  type="text"
                  name="ItemTitle"
                  defaultValue={book.ItemTitle}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Author Name</label>
                <input
                  type="text"
                  name="ItemAuthor"
                  defaultValue={book.ItemAuthor}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Book Type</label>
                <input
                  type="text"
                  name="ItemType"
                  defaultValue={book.ItemType}
                  className="form-control"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Price</label>
                  <input
                    type="text"
                    name="ItemPrice"
                    defaultValue={book.ItemPrice}
                    className="form-control"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Quantity</label>
                  <input
                    type="text"
                    name="ItemQuantity"
                    defaultValue={book.ItemQuantity}
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="ItemDescription"
                  defaultValue={book.ItemDescription}
                  className="form-control"
                  rows={3}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Update Book
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
