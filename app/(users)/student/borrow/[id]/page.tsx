import { borrowAction } from '@/app/action/UseractionDelete';

export default function BorrowBook({ params }: { params: { id: string } }) {
  const { id } = params;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Confirm Borrow</h2>
      <form action={borrowAction}>
        <input type="hidden" name="ItemTranID" value={id} />
        <button type="submit" className="btn btn-success w-100">Borrow Book</button>
      </form>
    </div>
  );
}
