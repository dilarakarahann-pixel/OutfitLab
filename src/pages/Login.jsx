import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, Heart, Star, Sparkles, Smartphone, User, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login', 'signup', 'forgot_password'
  const [notification, setNotification] = useState('');
  const navigate = useNavigate();

  const toggleMode = (mode) => {
    setAuthMode(mode);
    setNotification('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthAction = () => {
    if (authMode === 'signup') {
      setNotification('Hesabınız oluştu');
      // Optional: Switch to login after a delay
      setTimeout(() => {
        setNotification('');
        setAuthMode('login');
      }, 2000);
    } else {
      // Handle login or other actions if needed, for now just clear notification
      setNotification('');
      if (authMode === 'login') {
        navigate('/');
      }
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 dark:bg-zinc-900 flex items-center justify-center p-4 md:p-6 lg:p-8 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 left-10 text-pink-400/20 w-16 h-16 animate-pulse">
          <Sparkles className="w-full h-full" />
        </div>
        <div className="absolute bottom-40 right-20 text-pink-400/15 w-12 h-12 animate-bounce">
          <Sparkles className="w-full h-full" />
        </div>
      </div>

      {notification && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg animate-fade-in-down font-bold">
          {notification}
        </div>
      )}

      <div className="relative z-10 layout-content-container flex flex-col md:flex-row w-full max-w-[1100px] bg-white dark:bg-zinc-800 rounded-[2rem] shadow-2xl shadow-pink-200/60 dark:shadow-none overflow-hidden min-h-[650px] border border-white/50 dark:border-zinc-700 transition-all duration-300">

        {/* Left Side - Image/Brand */}
        <div className="hidden md:block w-1/2 relative bg-gray-100 dark:bg-zinc-700">
          <div className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBr73wOHc8CSJ4TWo1h7T4H15S1Xpb9_urNIdl7Bl36lh51tQNnmmxUo4ljDx-jRyKpg4K-Cog_ufqj-DrgOSt_Gcwe3V9VPaX8JbARXR0DCbljpI3mGPVBpPAzuUEmmDCMI1KCKPgFc8cPJKkcnhD8TsO4234kBe4LBCUA7sRUMjDmWWy8TNlMa2HK9aDVWfpP4tZvO6HkB1PD6XdQo9y5ngjIeRm1E1E0RuFXNB1gN0Lal4eWLM2PqrgRWIfsuj6nE0JkxCy_qcgv")' }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 to-transparent flex flex-col justify-end p-12">
            <div className="text-white space-y-4">
              <div className="flex gap-2 mb-2">
                <Sparkles className="text-pink-200" />
                <Star className="text-pink-300 w-4 h-4 mt-2 fill-current" />
              </div>
              <h2 className="text-4xl font-bold leading-tight drop-shadow-sm">Plan your perfect look for every occasion.</h2>
              <p className="text-pink-100 text-lg font-normal">Join thousands of fashion enthusiasts organizing their digital wardrobe.</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form Container */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <div className="absolute top-10 right-10 opacity-20 text-pink-500 pointer-events-none">
            <Star className="w-10 h-10 animate-spin-slow" />
          </div>

          <div className="absolute top-6 left-6 md:hidden">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 text-pink-500">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white">OutfitLab</span>
            </Link>
          </div>

          <div className="mb-10 text-center md:text-left mt-8 md:mt-0">
            {authMode === 'login' && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-3">Welcome Back</h1>
                <p className="text-gray-500 dark:text-gray-400 text-base">Please enter your details to sign in.</p>
              </>
            )}
            {authMode === 'signup' && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-3">Create Account</h1>
                <p className="text-gray-500 dark:text-gray-400 text-base">Start your style journey today.</p>
              </>
            )}
            {authMode === 'forgot_password' && (
              <>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-3">Reset Password</h1>
                <p className="text-gray-500 dark:text-gray-400 text-base">Enter your email to receive reset instructions.</p>
              </>
            )}
          </div>

          <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); handleAuthAction(); }}>

            {authMode === 'signup' && (
              <div className="flex flex-col gap-2 animate-fadeIn">
                <label className="text-sm font-semibold text-gray-900 dark:text-white ml-2">Full Name</label>
                <div className="group flex w-full items-center rounded-full border border-gray-200 dark:border-zinc-700 bg-pink-50/50 dark:bg-zinc-900 focus-within:border-pink-500 focus-within:ring-2 focus-within:ring-pink-500/20 h-14 px-4 transition-all">
                  <User className="text-gray-400 dark:text-gray-500 mr-3 group-focus-within:text-pink-500 transition-colors w-5 h-5" />
                  <input
                    className="flex-1 bg-transparent border-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none p-0 text-base"
                    placeholder="Dilara Karahan"
                    type="text"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900 dark:text-white ml-2">Email Address</label>
              <div className="group flex w-full items-center rounded-full border border-gray-200 dark:border-zinc-700 bg-pink-50/50 dark:bg-zinc-900 focus-within:border-pink-500 focus-within:ring-2 focus-within:ring-pink-500/20 h-14 px-4 transition-all">
                <Mail className="text-gray-400 dark:text-gray-500 mr-3 group-focus-within:text-pink-500 transition-colors w-5 h-5" />
                <input
                  className="flex-1 bg-transparent border-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none p-0 text-base"
                  placeholder="name@example.com"
                  type="email"
                />
              </div>
            </div>

            {authMode !== 'forgot_password' && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-900 dark:text-white ml-2">Password</label>
                <div className="group flex w-full items-center rounded-full border border-gray-200 dark:border-zinc-700 bg-pink-50/50 dark:bg-zinc-900 focus-within:border-pink-500 focus-within:ring-2 focus-within:ring-pink-500/20 h-14 px-4 transition-all">
                  <Lock className="text-gray-400 dark:text-gray-500 mr-3 group-focus-within:text-pink-500 transition-colors w-5 h-5" />
                  <input
                    className="flex-1 bg-transparent border-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none p-0 text-base"
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 dark:text-gray-500 hover:text-pink-500 dark:hover:text-pink-500 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between px-2">
              {authMode !== 'forgot_password' && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 dark:border-zinc-600 text-pink-500 focus:ring-pink-500 bg-transparent" />
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Remember me</span>
                </label>
              )}

              {authMode === 'login' && (
                <button type="button" onClick={() => toggleMode('forgot_password')} className="text-sm font-bold text-gray-900 dark:text-white hover:text-pink-500 transition-colors ml-auto">
                  Forgot Password?
                </button>
              )}
            </div>

            <button type="submit" className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 bg-pink-500 text-white text-base font-bold leading-normal tracking-wide hover:bg-pink-600 transition-all shadow-lg shadow-pink-500/30 hover:scale-[1.02] active:scale-95">
              <span className="truncate">
                {authMode === 'login' && 'Log In'}
                {authMode === 'signup' && 'Create Account'}
                {authMode === 'forgot_password' && 'Send Reset Link'}
              </span>
            </button>

            {authMode === 'forgot_password' && (
              <button type="button" onClick={() => toggleMode('login')} className="flex items-center justify-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </button>
            )}

            {authMode !== 'forgot_password' && (
              <>
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-zinc-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white dark:bg-zinc-800 px-4 text-gray-500 dark:text-gray-400 font-medium">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button type="button" className="flex items-center justify-center gap-3 h-12 rounded-full border border-gray-200 dark:border-zinc-700 bg-transparent hover:bg-pink-50 dark:hover:bg-zinc-700 hover:border-pink-200 transition-colors">
                    <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDycOlno-w7P-aF-dZcI6ernest-6_N7BOBuRqP8KXEfSKMcazUOsMKglPxZ-jheTB3t9dvOKctzfr62qKY_um75MaAYLc7ObMMSdfNKm1C0Ffw0SScc84BbIQFgLIptuz-ruNQl1VMll-AhJtoqpCAe-_z3rElYj8CxuYxbRyo-3nNhhrYaQFqlrCPRshAzhfOP8vdGC8sMWHmeitQkpyGF2eF14LJ6dntklMUynA4VAO5k7GCCxz01hrKbYru_-ZlF48utEKsog9" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Google</span>
                  </button>
                  <button type="button" className="flex items-center justify-center gap-3 h-12 rounded-full border border-gray-200 dark:border-zinc-700 bg-transparent hover:bg-pink-50 dark:hover:bg-zinc-700 hover:border-pink-200 transition-colors">
                    <Smartphone className="w-5 h-5 text-gray-900 dark:text-white" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Apple</span>
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="mt-8 text-center min-h-[20px]">
            {authMode === 'login' && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Don't have an account?
                <button onClick={() => toggleMode('signup')} className="font-bold text-gray-900 dark:text-white hover:text-pink-500 ml-1 transition-colors">Sign up</button>
              </p>
            )}
            {authMode === 'signup' && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Already have an account?
                <button onClick={() => toggleMode('login')} className="font-bold text-gray-900 dark:text-white hover:text-pink-500 ml-1 transition-colors">Log in</button>
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-0 w-full text-center hidden md:block">
        <div className="flex justify-center gap-6 text-xs text-gray-400 dark:text-gray-500 font-medium">
          <a href="#" className="hover:text-pink-500 dark:hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-pink-500 dark:hover:text-gray-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  );
}

