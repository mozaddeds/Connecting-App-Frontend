"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const signUpSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .min(2, "First name must be at least 2 characters"),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isValid },
    setError,
    reset,
    watch
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange", // Real-time validation
  });

  // Get all watched values for conditional rendering
  const watchedValues = watch();

  const onSubmit = async (data: SignUpFormData) => {
    if (!agreedToTerms) {
      console.log("❌ SignUp Form - Terms not agreed");
      setError("root", {
        message: "Please agree to the Terms and Conditions",
      });
      return;
    }

    setIsLoading(true);
    console.log("🚀 SignUp Form - Submitting data:", {
      ...data,
      password: "***", // Hide password in logs
    });

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("✅ SignUp Form - Success! Account created for:", {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
      });

      // Clear form
      reset();
      setAgreedToTerms(false);
      console.log("🧹 SignUp Form - Form cleared");

      // Redirect to homepage
      console.log("🔀 SignUp Form - Redirecting to /homepage");
      router.push("/homepage");
    } catch (error) {
      console.error("❌ SignUp Form - Error:", error);
      setError("root", {
        message: "An error occurred during sign up. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Password strength indicator
  const password = watch("password");
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { strength: 0, text: "" };

    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;

    const texts = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
    return { strength, text: texts[strength] };
  };

  const passwordStrength = getPasswordStrength(password || "");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            First Name
          </label>
          <input
            {...register("firstName")}
            type="text"
            id="firstName"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 ${
              errors.firstName
                ? "border-red-500 bg-red-50"
                : touchedFields.firstName && !errors.firstName
                ? "border-green-500 bg-green-50"
                : "border-gray-300"
            }`}
            placeholder="First name"
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.firstName.message}
            </p>
          )}
          {touchedFields.firstName &&
            !errors.firstName &&
            watchedValues.firstName && (
              <p className="mt-1 text-sm text-green-600">
                ✓ First name looks good!
              </p>
            )}
        </div>

        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Last Name
          </label>
          <input
            {...register("lastName")}
            type="text"
            id="lastName"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 ${
              errors.lastName
                ? "border-red-500 bg-red-50"
                : touchedFields.lastName && !errors.lastName
                ? "border-green-500 bg-green-50"
                : "border-gray-300"
            }`}
            placeholder="Last name"
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.lastName.message}
            </p>
          )}
          {touchedFields.lastName &&
            !errors.lastName &&
            watchedValues.lastName && (
              <p className="mt-1 text-sm text-green-600">
                ✓ Last name looks good!
              </p>
            )}
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Email Address
        </label>
        <input
          {...register("email")}
          type="email"
          id="email"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 ${
            errors.email
              ? "border-red-500 bg-red-50"
              : touchedFields.email && !errors.email
              ? "border-green-500 bg-green-50"
              : "border-gray-300"
          }`}
          placeholder="Enter your email"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
        {touchedFields.email && !errors.email && watchedValues.email && (
          <p className="mt-1 text-sm text-green-600">✓ Email looks good!</p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Password
        </label>
        <input
          {...register("password")}
          type="password"
          id="password"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 ${
            errors.password
              ? "border-red-500 bg-red-50"
              : touchedFields.password && !errors.password
              ? "border-green-500 bg-green-50"
              : "border-gray-300"
          }`}
          placeholder="Create a password"
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
        )}

        {/* Password Strength Indicator */}
        {password && (
          <div className="mt-2">
            <div className="flex justify-between text-xs mb-1">
              <span>Password strength:</span>
              <span
                className={`font-medium ${
                  passwordStrength.strength <= 1
                    ? "text-red-600"
                    : passwordStrength.strength <= 2
                    ? "text-orange-600"
                    : passwordStrength.strength <= 3
                    ? "text-yellow-600"
                    : "text-green-600"
                }`}
              >
                {passwordStrength.text}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  passwordStrength.strength <= 1
                    ? "bg-red-500 w-1/4"
                    : passwordStrength.strength <= 2
                    ? "bg-orange-500 w-1/2"
                    : passwordStrength.strength <= 3
                    ? "bg-yellow-500 w-3/4"
                    : "bg-green-500 w-full"
                }`}
              ></div>
            </div>
          </div>
        )}

        <p className="mt-1 text-xs text-gray-500">
          Must be at least 8 characters with uppercase, lowercase, and number
        </p>
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Confirm Password
        </label>
        <input
          {...register("confirmPassword")}
          type="password"
          id="confirmPassword"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 ${
            errors.confirmPassword
              ? "border-red-500 bg-red-50"
              : touchedFields.confirmPassword &&
                !errors.confirmPassword &&
                watchedValues.confirmPassword
              ? "border-green-500 bg-green-50"
              : "border-gray-300"
          }`}
          placeholder="Confirm your password"
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-600">
            {errors.confirmPassword.message}
          </p>
        )}
        {touchedFields.confirmPassword &&
          !errors.confirmPassword &&
          watchedValues.confirmPassword && (
            <p className="mt-1 text-sm text-green-600">✓ Passwords match!</p>
          )}
      </div>

      {errors.root && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600 text-center">
            {errors.root.message}
          </p>
        </div>
      )}

      <div className="flex items-center">
        <input
          id="terms"
          type="checkbox"
          checked={agreedToTerms}
          onChange={(e) => {
            setAgreedToTerms(e.target.checked);
            console.log("📝 SignUp Form - Terms agreed:", e.target.checked);
          }}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
          I agree to the{" "}
          <button
            type="button"
            onClick={() =>
              console.log("📄 SignUp Form - Terms and Conditions clicked")
            }
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            Terms and Conditions
          </button>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading || !isValid || !agreedToTerms}
        className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin mr-2"></div>
            Creating account...
          </div>
        ) : (
          "Create Account"
        )}
      </button>
    </form>
  );
}
