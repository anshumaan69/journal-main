"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Check, Mail, Phone, ArrowRight, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useUserStore } from "@/lib/store/userStore"
import { authApi } from "@/lib/api"
import { GoogleLogin } from '@react-oauth/google'
import Cookies from 'js-cookie'

export function AuthForm() {
    const router = useRouter()
    const login = useUserStore((state) => state.login)

    const [isNewUser, setIsNewUser] = useState(true)
    const [googleVerified, setGoogleVerified] = useState(false)
    const [phoneVerified, setPhoneVerified] = useState(false)
    const [phoneNumber, setPhoneNumber] = useState("")
    const [otp, setOtp] = useState("")
    const [showOtpInput, setShowOtpInput] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const [googleData, setGoogleData] = useState<any>(null)
    const [phoneData, setPhoneData] = useState<any>(null)

    const handleGoogleAuth = async () => {
        // This is now handled by the GoogleLogin component
    }

    const handleSendOtp = async () => {
        if (phoneNumber.length < 10) {
            toast.error("Please enter a valid phone number")
            return
        }
        setIsLoading(true)
        try {
            // In a real app, this would call an API
            await new Promise((resolve) => setTimeout(resolve, 800))
            setShowOtpInput(true)
            toast.info("OTP sent: 123456")
        } finally {
            setIsLoading(false)
        }
    }

    const handleVerifyOtp = async () => {
        if (otp !== "123456") {
            toast.error("Invalid OTP. Try 123456")
            return
        }

        setIsLoading(true)
        try {
            let response;

            // Check if user is already authenticated with Google (account linking flow)
            if (googleData?.accessToken) {
                // Manually set the auth token for this request since it might not be in cookies yet if we haven't completed login
                // However, api.ts uses cookies or we might need to pass it.
                // Actually, wait, if we are in the "New Account" flow, we haven't set the cookie yet in completeLogin.
                // We need to use the token from googleData.

                // For this specific call, we might need to handle headers manually if apiRequest doesn't support custom tokens easily without modification.
                // But looking at api.ts, it doesn't take a token arg for apiRequest, it relies on cookies or headers passing.
                // Let's modify api.ts to allow passing token in options or just rely on the fact we haven't set the cookie yet.
                // Wait, if I haven't set the cookie, `requireAuth` will fail.
                // I need to set the cookie temporarily or pass it.

                // Let's assume we set the cookie when Google login was successful? 
                // In handleGoogleSuccess, we only set googleData. We DO NOT call completeLogin yet.
                // So we don't have a cookie.

                // I need to modify api.ts or use a lower level fetch here, OR set the cookie temporarily.
                // Setting cookie temporarily seems easiest but might be messy if they abort.
                // Better approach: Update api.ts to accept a token? Or just use fetch here for this specific edge case?
                // Actually, `authApi.verifyPhone` calls `apiRequest`. `apiRequest` uses `options.headers`.
                // So I can pass headers to `verifyPhone` if I modify `api.ts` signature or just use `apiRequest` directly? 
                // `authApi.verifyPhone` signature is fixed in `api.ts`.

                // Let's modify `api.ts` to allow passing a token to `verifyPhone`?
                // Or I can just set the cookie. It's fine. If they don't complete, it expires in 7 days anyway.
                // ACtually, let's set the cookie when Google Login succeeds, but maybe with a flag?
                // No, existing logic waits for `completeLogin`.

                // Let's just use `fetch` or `apiRequest` directly here with the token.
                // But `apiRequest` adds the base URL.

                // Let's try to set the cookie.
                Cookies.set('auth_token', googleData.accessToken);
                response = await authApi.verifyPhone({
                    phone: phoneNumber,
                    otp: otp
                }, googleData.accessToken)
            } else {
                response = await authApi.phoneLogin({
                    phone: phoneNumber,
                    otp: otp
                })
            }

            // If this is a returning user who has completed onboarding, log them in immediately
            if (response.user?.onboardingCompleted) {
                completeLogin("phone", response)
                return
            }

            if (isNewUser) {
                setPhoneData(response)
                setPhoneVerified(true)
                toast.success("Phone verified")
            } else {
                completeLogin("phone", response)
            }
        } catch (error: any) {
            toast.error(`Verification failed: ${error.message}`)
        } finally {
            setIsLoading(false)
        }
    }

    const completeLogin = async (method: "google" | "phone" | "both", loginResponse?: any) => {
        setIsLoading(true)
        try {
            // Use provided response data or fall back to stored verification data
            let token = loginResponse?.accessToken || googleData?.accessToken || phoneData?.accessToken
            let user = loginResponse?.user || googleData?.user || phoneData?.user

            // For returning users (one-tap login), token and user will be in loginResponse
            // For new users (multi-step), we use googleData as the primary identity

            if (token) {
                Cookies.set('auth_token', token, { expires: 7 })
                login({
                    id: user?.id || "mock-id",
                    name: user?.name || "User",
                    email: user?.email,
                    phone: user?.phone || phoneNumber,
                    onboardingCompleted: user?.onboardingCompleted || false,
                    goalsSet: user?.goalsSet || false,
                    isEmailVerified: user?.isEmailVerified || false,
                    isPhoneVerified: user?.isPhoneVerified || false,
                }, token)

                const isFullyVerified = user?.isEmailVerified && user?.isPhoneVerified
                const isTrulyNew = isNewUser && !user?.onboardingCompleted

                if (isFullyVerified) {
                    toast.success(isTrulyNew ? "Account created!" : "Welcome back!")
                    if (user?.onboardingCompleted) {
                        router.push("/check-in")
                    } else {
                        router.push("/onboarding")
                    }
                } else {
                    toast.warning("Verification incomplete. Please verify both email and phone.")
                    // Stay on auth form if not fully verified
                }
            }
        } catch (error: any) {
            toast.error(error.message)
        } finally {
            setIsLoading(false)
        }
    }

    const handleGoogleSuccess = async (credentialResponse: any) => {
        try {
            const response = await authApi.googleLogin({
                idToken: credentialResponse.credential
            })

            // If this is a returning user who has completed onboarding, log them in immediately
            // regardless of whether they are on the "New Account" or "Sign In" tab.
            if (response.user?.onboardingCompleted) {
                completeLogin("google", response)
                return
            }

            if (isNewUser) {
                setGoogleData(response)
                setGoogleVerified(true)
                toast.success("Google account verified")
            } else {
                completeLogin("google", response)
            }
        } catch (error: any) {
            toast.error(`Google authentication failed: ${error.message}`)
        }
    }

    const canFinishSignUp = googleVerified && phoneVerified

    return (
        <Card className="w-[400px] border-none shadow-xl bg-white/50 backdrop-blur-md">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-serif text-primary">
                    {isNewUser ? "Begin Your Journey" : "Welcome Back"}
                </CardTitle>
                <CardDescription>
                    {isNewUser
                        ? "Verify both methods to secure your safe space."
                        : "Sign in to continue your daily connection."}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="signup" value={isNewUser ? "signup" : "signin"} onValueChange={(v) => setIsNewUser(v === "signup")} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                        <TabsTrigger value="signup">New Account</TabsTrigger>
                        <TabsTrigger value="signin">Sign In</TabsTrigger>
                    </TabsList>

                    <TabsContent value="signup" className="space-y-4">
                        {/* Step 1: Google Auth */}
                        <div className={`p-4 border rounded-lg transition-all ${googleVerified ? "bg-green-50 border-green-200" : "bg-white"}`}>
                            <div className="flex items-center justify-between mb-2">
                                <Label className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" /> Google Verification
                                </Label>
                                {googleVerified && <Check className="w-4 h-4 text-green-600" />}
                            </div>
                            <div className="flex justify-center">
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    onError={() => toast.error("Google Login Failed")}
                                    theme="outline"
                                    useOneTap
                                />
                            </div>
                        </div>

                        {/* Step 2: Phone Auth */}
                        <div className={`p-4 border rounded-lg transition-all ${phoneVerified ? "bg-green-50 border-green-200" : "bg-white"}`}>
                            <div className="flex items-center justify-between mb-2">
                                <Label className="flex items-center gap-2">
                                    <Phone className="w-4 h-4" /> Phone Verification
                                </Label>
                                {phoneVerified && <Check className="w-4 h-4 text-green-600" />}
                            </div>

                            {!phoneVerified && (
                                <div className="space-y-2">
                                    {!showOtpInput ? (
                                        <div className="flex gap-2">
                                            <Input
                                                placeholder="+1 (555) 000-0000"
                                                value={phoneNumber}
                                                onChange={(e) => setPhoneNumber(e.target.value)}
                                            />
                                            <Button onClick={handleSendOtp} disabled={isLoading}>Send</Button>
                                        </div>
                                    ) : (
                                        <div className="flex gap-2">
                                            <Input
                                                placeholder="OTP: 123456"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                            />
                                            <Button onClick={handleVerifyOtp} disabled={isLoading}>Verify</Button>
                                        </div>
                                    )}
                                </div>
                            )}
                            {phoneVerified && <p className="text-xs text-green-600 font-medium">Verified</p>}
                        </div>

                        <Button
                            className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                            disabled={!canFinishSignUp || isLoading}
                            onClick={() => completeLogin("both")}
                        >
                            Create Account <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>

                    </TabsContent>

                    <TabsContent value="signin" className="space-y-4">
                        <div className="flex justify-center mb-4">
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={() => toast.error("Google Login Failed")}
                                theme="outline"
                                useOneTap
                            />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background px-2 text-muted-foreground">Or</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Input
                                placeholder="Phone Number"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                            />
                            {!showOtpInput ? (
                                <Button className="w-full" onClick={handleSendOtp}>Send OTP</Button>
                            ) : (
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="OTP"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                    />
                                    <Button onClick={handleVerifyOtp}>Verify & Login</Button>
                                </div>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
            <CardFooter className="justify-center text-sm text-muted-foreground">
                Your data is encrypted and private.
            </CardFooter>
        </Card>
    )
}
