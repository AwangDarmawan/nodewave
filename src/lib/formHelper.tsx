import { FieldError } from "react-hook-form";
import { cn } from "@/lib/utils";

/**
 * 🔹 Generate input className berdasarkan ada/tidaknya error
 */
export function inputClass(hasError?: FieldError) {
  return cn(
    "mt-1 w-full px-3 py-2 border rounded-md outline-none transition-all duration-150",
    hasError ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
  );
}

/**
 * 🔹 Komponen kecil untuk menampilkan pesan error di bawah input
 */
export function FormErrorMessage({ error }: { error?: FieldError }) {
  if (!error) return null;
  return <p className="text-red-500 text-sm mt-1">{error.message}</p>;
}
