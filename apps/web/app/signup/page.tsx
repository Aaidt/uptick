import AuthLayout from "@/components/Authlayout";

export default function SignupPage() {
  return (
    <AuthLayout title="Start for free" subtitle="Join 10,000+ developers monitoring their apps.">
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">First name</label>
            <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Last name</label>
            <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Work Email</label>
          <input type="email" placeholder="you@company.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
          <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>

        <button className="w-full mt-2 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          Create free account
        </button>
      </form>

      <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>Free plan includes:</strong> 10 monitors, 3-minute checks, and unlimited email alerts. No credit card required.
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account? <a href="/login" className="text-indigo-600 font-bold hover:text-indigo-700">Log in</a>
      </p>
    </AuthLayout>
  );
}