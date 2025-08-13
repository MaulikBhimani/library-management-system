import Image from "next/image";
import Link from "next/link";
import { PrismaClient } from "./generated/prisma";

export default async function Home() {
    const prisma = new PrismaClient();
      // const data = await prisma.items.findMany();

      const data = await prisma.items.findMany({
  include: {
    item_tran: true, // Fetch related copies
  },
});

  return (
  <>
    <main className="px-4 md:px-8 py-6">

  <section className="bg-white p-4 rounded shadow mb-6">
    <h1 className="text-xl font-semibold mb-4">Discover Books</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <input type="text" placeholder="Book Title" className="border px-3 py-2 rounded w-full" />
      <input type="text" placeholder="Author Name" className="border px-3 py-2 rounded w-full" />
      <input type="text" placeholder="Type" className="border px-3 py-2 rounded w-full" />
      <div className="mt-4 flex flex-col sm:flex-row justify-end gap-3">
        <button className="px-4 py-2 bg-gray-200 text-sm rounded">Clear All</button>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded">Search Books</button>
      </div>
    </div>
  </section>

  <div className="flex flex-col lg:flex-row gap-6">

    <aside className="w-full lg:w-1/4 space-y-4">
      <div>
        <h3 className="font-medium mb-1">Genre</h3>
        <ul className="space-y-1 text-sm">
          <li><label><input type="checkbox" className="mr-2" /> Philosophy</label></li>
          <li><label><input type="checkbox" className="mr-2" /> Literature</label></li>
          <li><label><input type="checkbox" className="mr-2" /> Mathematics</label></li>
          <li><label><input type="checkbox" className="mr-2" /> Physics</label></li>
        </ul>
      </div>
      <div>
        <h3 className="font-medium mb-1">Author</h3>
        <ul className="space-y-1 text-sm">
          <li><label><input type="checkbox" className="mr-2" /> Robert C. Martin</label></li>
          <li><label><input type="checkbox" className="mr-2" /> Martin Fowler</label></li>
        </ul>
      </div>
      <div>
        <h3 className="font-medium mb-1">Availability</h3>
        <ul className="space-y-1 text-sm">
          <li><label><input type="checkbox" className="mr-2" /> Available Now</label></li>
          <li><label><input type="checkbox" className="mr-2" /> Reserved</label></li>
        </ul>
      </div>
    </aside>

    
  {data.map((i: any) => (
    <div
      key={i.ItemId }
      className="bg-white p-4 rounded shadow hover:shadow-md transition"
    >
      <img
        src={i.ItemImage || "https://placehold.co/100x140"}
        alt="Book Cover"
        className="mb-3 mx-auto"
      />
      <h4 className="font-semibold text-base">{i.ItemTitle}</h4>
      <p className="text-sm text-gray-500">by {i.ItemAuthor}</p>
      <p className="text-xs mt-1 text-gray-600">ISBN: {i.ItemType}</p>
      <p className="text-green-600 font-medium text-sm mt-2">
        ✔ Available ({i.AvailableCopies}/{i.TotalCopies})
      </p>
      <div className="flex gap-2 mt-3">
        <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded">
          <Link href={'/Book/'+i.ItemId } className="text-white no-underline">
            View Details
          </Link>
        </button>
        <button className="px-3 py-1 border text-sm rounded">Reserve</button>
      </div>
    </div>
  ))}
{/*   
 <section className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
  {data.map((i: any) => {
  const totalCopies = i.item_tran.length;
  const availableCopies = i.item_tran.filter((t: any) => t.IsAvailable).length;

  return (
    <div key={i.ItemId} className="bg-white p-4 rounded shadow hover:shadow-md transition">
      <img
        src={i.ItemImage || "https://placehold.co/100x140"}
        alt="Book Cover"
        className="mb-3 mx-auto"
      />
      <h4 className="font-semibold text-base">{i.ItemTitle}</h4>
      <p className="text-sm text-gray-500">by {i.ItemAuthor}</p>
      <p className="text-xs mt-1 text-gray-600">Type: {i.ItemType}</p>

      {availableCopies > 0 ? (
        <p className="text-green-600 font-medium text-sm mt-2">
          ✔ Available ({availableCopies}/{totalCopies})
        </p>
      ) : (
        <p className="text-red-500 font-medium text-sm mt-2">❌ Not Available</p>
      )}

      <div className="flex gap-2 mt-3">
        <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded">
          <Link href={'/Book/' + i.ItemId} className="text-white no-underline">
            View Details
          </Link>
        </button>

        {availableCopies > 0 ? (
          <form action={`/student/borrow/${i.ItemId}`} method="post">
            <button type="submit" className="px-3 py-1 border text-sm rounded">
              Borrow
            </button>
          </form>
        ) : (
          <button disabled className="px-3 py-1 bg-gray-300 text-sm rounded">
            Not Available
          </button>
        )}
      </div>
    </div>
  );
})}

</section> */}

  </div>

</main>
  </>
  );
}
