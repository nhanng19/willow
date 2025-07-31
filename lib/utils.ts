import { NextResponse } from "next/server";

export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(' ');
}

export function validateFormInput<T>(data: Record<string, T>): string[] {
  const missingData: string[] = [];
  for (const key in data) {
    if (!data[key]) {
      missingData.push(key);
    }
  }
  return missingData;
}

export const errorResponse = (err: any) => {
  console.error('Error:', err);
  return NextResponse.json(
    { message: "Internal Server Error" },
    { status: 500 }
  );
};