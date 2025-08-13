import { returnAction } from '@/app/action/UseractionDelete';

export default function ReturnBook({ params }: { params: { id: string } }) {
  const { id } = params;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Confirm Return</h2>
      <form action={returnAction}>
        <input type="hidden" name="ItemTranID" value={id} />
        <button type="submit" className="btn btn-danger w-100">Return Book</button>
      </form>
    </div>
  );
}
