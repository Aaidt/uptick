import AuthLayout from "@/components/Authlayout";

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Log in to your Uptiq account">
      <form className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Username</label>
          <input 
            type="text" 
            placeholder="Enter your username"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-sm"
          />
        </div>

        <div>
           <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-bold text-slate-700">Password</label>
            <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Forgot password?</a>
          </div>
          <input 
            type="password" 
            placeholder="••••••••"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-sm"
          />
        </div>

        <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          Sign In
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account? <a href="/signup" className="text-indigo-600 font-bold hover:text-indigo-700">Sign up</a>
      </p>
    </AuthLayout>
  );
}