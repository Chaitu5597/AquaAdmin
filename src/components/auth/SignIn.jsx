import { useState } from "react";
import { User, Lock, Loader2 } from "lucide-react";

export default function SignIn({ onLogin }) {
  const [empIdOrPhone, setEmpIdOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validUsers = [
    { id: "EMP001", password: "1111", name: "Rajesh Kumar" },
    { id: "EMP002", password: "2222", name: "Priya Sharma" },
    { id: "EMP003", password: "3333", name: "Amit Patel" },
    { id: "EMP004", password: "4444", name: "Sunita Verma" },
    { id: "9876543210", password: "0000", name: "Vikram Singh" },
    { id: "9123456789", password: "9999", name: "Neha Gupta" },
    { id: "9988776655", password: "5555", name: "Rohit Mehta" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const user = validUsers.find(u => u.id === empIdOrPhone.trim());
      if (user && user.password === password) {
        onLogin({ name: user.name, id: user.id });
      } else {
        setError("Invalid Employee ID / Phone or Password");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Aqua Admin</h1>
          <p className="text-gray-600 mt-2">Sign in with Employee ID or Phone</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee ID or Phone Number
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                required
                value={empIdOrPhone}
                onChange={(e) => setEmpIdOrPhone(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                placeholder="EMP001 or 9876543210"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password / PIN</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                placeholder="••••••"
              />
            </div>
          </div>

          {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm text-center">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-3"
          >
            {loading ? <><Loader2 className="animate-spin" size={24} /> Signing in...</> : "Sign In"}
          </button>

          <div className="mt-6 text-xs text-gray-500">
            <p className="font-semibold text-center text-gray-700 mb-2">Demo Logins</p>
            <div className="grid grid-cols-2 gap-2 text-left text-gray-600">
              <div>EMP001 → 1111</div>
              <div>EMP002 → 2222</div>
              <div>EMP003 → 3333</div>
              <div>9876543210 → 0000</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}