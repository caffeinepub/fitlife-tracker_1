import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, ArrowLeft, Eye, EyeOff, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Props {
  onLogin: (username: string, password: string) => string | null;
  onSignup: (
    username: string,
    email: string,
    password: string,
  ) => string | null;
  onBack: () => void;
  dark: boolean;
  toggleDark: () => void;
}

export function AuthPage({
  onLogin,
  onSignup,
  onBack,
  dark,
  toggleDark,
}: Props) {
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [showLoginPw, setShowLoginPw] = useState(false);

  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [signupError, setSignupError] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);
  const [showSignupPw, setShowSignupPw] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!loginUsername || !loginPassword) {
      setLoginError("Please fill in all fields");
      return;
    }
    setLoginLoading(true);
    setTimeout(() => {
      const err = onLogin(loginUsername, loginPassword);
      if (err) setLoginError(err);
      setLoginLoading(false);
    }, 400);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");
    if (!signupUsername || !signupPassword || !signupConfirm) {
      setSignupError("Please fill in all required fields");
      return;
    }
    if (signupUsername.length < 3) {
      setSignupError("Username must be at least 3 characters");
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters");
      return;
    }
    if (signupPassword !== signupConfirm) {
      setSignupError("Passwords do not match");
      return;
    }
    setSignupLoading(true);
    setTimeout(() => {
      const err = onSignup(signupUsername, signupEmail, signupPassword);
      if (err) setSignupError(err);
      setSignupLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-navy dark:bg-navy-deep flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        <button
          type="button"
          data-ocid="auth.back.button"
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
        >
          <ArrowLeft size={16} /> Back to home
        </button>
        <button
          type="button"
          onClick={toggleDark}
          className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      {/* Auth card */}
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-green-fit/20 border border-green-fit/30 flex items-center justify-center mb-4">
              <Activity size={28} className="text-green-fit" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white">
              FitLife Tracker
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Your fitness journey starts here
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <Tabs defaultValue="login">
              <TabsList
                data-ocid="auth.tabs"
                className="w-full mb-6 bg-white/5 border border-white/10 rounded-xl p-1"
              >
                <TabsTrigger
                  value="login"
                  data-ocid="auth.login.tab"
                  className="flex-1 rounded-lg text-white/60 data-[state=active]:bg-green-fit data-[state=active]:text-white font-medium"
                >
                  Log In
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  data-ocid="auth.signup.tab"
                  className="flex-1 rounded-lg text-white/60 data-[state=active]:bg-green-fit data-[state=active]:text-white font-medium"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>

              {/* Login */}
              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="login-username"
                      className="text-white/80 text-sm"
                    >
                      Username
                    </Label>
                    <Input
                      id="login-username"
                      data-ocid="login.username.input"
                      type="text"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="Enter your username"
                      autoComplete="username"
                      className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-green-fit focus:ring-green-fit"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="login-password"
                      className="text-white/80 text-sm"
                    >
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        data-ocid="login.password.input"
                        type={showLoginPw ? "text" : "password"}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-green-fit focus:ring-green-fit pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
                      >
                        {showLoginPw ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  {loginError && (
                    <p
                      data-ocid="login.error_state"
                      className="text-red-400 text-sm"
                    >
                      {loginError}
                    </p>
                  )}
                  <Button
                    data-ocid="login.submit_button"
                    type="submit"
                    disabled={loginLoading}
                    className="w-full bg-green-fit hover:bg-green-dark text-white font-semibold rounded-xl h-11"
                  >
                    {loginLoading ? "Signing in..." : "Sign In"}
                  </Button>
                </form>
                <p className="text-center text-white/40 text-xs">
                  New here? Switch to the Sign Up tab above.
                </p>
              </TabsContent>

              {/* Signup */}
              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-username"
                      className="text-white/80 text-sm"
                    >
                      Username <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="signup-username"
                      data-ocid="signup.username.input"
                      type="text"
                      value={signupUsername}
                      onChange={(e) => setSignupUsername(e.target.value)}
                      placeholder="Choose a username"
                      autoComplete="username"
                      className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-green-fit focus:ring-green-fit"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-email"
                      className="text-white/80 text-sm"
                    >
                      Email{" "}
                      <span className="text-white/30 text-xs">(optional)</span>
                    </Label>
                    <Input
                      id="signup-email"
                      data-ocid="signup.email.input"
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-green-fit focus:ring-green-fit"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-password"
                      className="text-white/80 text-sm"
                    >
                      Password <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="signup-password"
                        data-ocid="signup.password.input"
                        type={showSignupPw ? "text" : "password"}
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        autoComplete="new-password"
                        className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-green-fit focus:ring-green-fit pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
                      >
                        {showSignupPw ? (
                          <EyeOff size={15} />
                        ) : (
                          <Eye size={15} />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-confirm"
                      className="text-white/80 text-sm"
                    >
                      Confirm Password <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="signup-confirm"
                      data-ocid="signup.confirm_password.input"
                      type="password"
                      value={signupConfirm}
                      onChange={(e) => setSignupConfirm(e.target.value)}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                      className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-green-fit focus:ring-green-fit"
                    />
                  </div>
                  {signupError && (
                    <p
                      data-ocid="signup.error_state"
                      className="text-red-400 text-sm"
                    >
                      {signupError}
                    </p>
                  )}
                  <Button
                    data-ocid="signup.submit_button"
                    type="submit"
                    disabled={signupLoading}
                    className="w-full bg-green-fit hover:bg-green-dark text-white font-semibold rounded-xl h-11"
                  >
                    {signupLoading ? "Creating account..." : "Create Account"}
                  </Button>
                </form>
                <p className="text-center text-white/40 text-xs">
                  Already have an account? Switch to the Log In tab above.
                </p>
              </TabsContent>
            </Tabs>
          </div>
        </motion.div>
      </div>

      <footer className="text-center text-white/25 text-xs py-4">
        &copy; {new Date().getFullYear()}. Built with{" "}
        <span className="text-green-fit">&hearts;</span> using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-fit hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
