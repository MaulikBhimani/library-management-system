import Image from "next/image";
import Link from "next/link";
import { PrismaClient } from "./generated/prisma";
import SearchForm from "./ui/SearchForm";
import BorrowButton from "./ui/BorrowButton";
import ProtectedLink from "./ui/ProtectedLink";

export default async function Home({ searchParams }: { searchParams?: { search?: string; author?: string; type?: string } }) {
  const prisma = new PrismaClient();
  const { search, author, type } = searchParams || {};

  const whereClause: any = {};
  
  if (search || author || type) {
    whereClause.AND = [];
    
    if (search) {
      whereClause.AND.push({
        OR: [
          { ItemTitle: { contains: search } },
          { ItemDescription: { contains: search } }
        ]
      });
    }
    
    if (author) {
      whereClause.AND.push({ ItemAuthor: { contains: author } });
    }
    
    if (type) {
      whereClause.AND.push({ ItemType: { contains: type } });
    }
  }

  const data = await prisma.items.findMany({
    where: whereClause,
    include: {
      borrowings: {
        where: { IsReturned: false }
      }
    },
  });

  return (
    <main className="px-4 md:px-8 py-6">
      <SearchForm />
      
      {/* Search Results Info */}
      {(search || author || type) && (
        <div className="bg-blue-50 p-3 rounded mb-4">
          <p className="text-sm text-blue-700 mb-0">
            📚 Found {data.length} book{data.length !== 1 ? 's' : ''}
            {search && ` matching "${search}"`}
            {author && ` by "${author}"`}
            {type && ` in "${type}"`}
          </p>
        </div>
      )}
      
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
        {data.map((i: any) => {
          const totalCopies = parseInt(i.ItemQuantity) || 0;
          const borrowedCount = i.borrowings.length;
          const availableCopies = totalCopies - borrowedCount;
          
          const displayTotal = totalCopies;
          const displayAvailable = availableCopies;

          return (
            <div key={i.ItemId} className="bg-white p-4 rounded shadow hover:shadow-md transition">
              <img
                src={i.ItemPicture || "https://placehold.co/150x200"}
                alt={i.ItemTitle}
                className="w-full h-48 object-cover mb-3 rounded"
              />
              <h4 className="font-semibold text-base mb-1">{i.ItemTitle}</h4>
              <p className="text-sm text-gray-600 mb-1">by {i.ItemAuthor}</p>
              <p className="text-xs text-gray-500 mb-2">{i.ItemType}</p>
              
              {displayAvailable > 0 ? (
                <p className="text-green-600 font-medium text-sm mb-3">
                  ✔ Available ({displayAvailable}/{displayTotal})
                </p>
              ) : (
                <p className="text-red-500 font-medium text-sm mb-3">❌ Not Available</p>
              )}
              
              <div className="flex gap-2">
                <ProtectedLink href={`/Book/${i.ItemId}`} className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 no-underline">
                  View Details
                </ProtectedLink>
                <BorrowButton bookId={i.ItemId} availableCopies={displayAvailable} />
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
