'use client';

import { loginAction } from "@/app/action/AuthActions";
import Link from 'next/link';
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const success = searchParams.get('success');

  return (
    <div className="max-w-md mx-auto p-4">
      {success && (
        <div className="alert alert-success mb-4 p-3 bg-green-50 border border-green-200 rounded">
          <strong>Success!</strong> {success}
        </div>
      )}
      
      <form action={loginAction} className="shadow rounded p-4">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          className="border p-2 w-full mb-3 rounded" 
          required 
        />
        
        <input 
          type="password" 
          name="password" 
          placeholder="Password" 
          className="border p-2 w-full mb-3 rounded" 
          required 
        />
        
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700">
          Login
        </button>
        
        <div className="mt-3 text-center">
          <Link href="/signup" className="text-blue-600 hover:underline">
            Don't have an account? Sign up
          </Link>
        </div>
      </form>
    </div>
  );
}
