import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  AppError,
  BadRequestError,
  DatabaseError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
  UnauthorizedError,
} from "../types";
import { NextApiResponse } from "next";
import { NextResponse } from "next/server";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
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

export const errorResponse = ( err: any) => {
  switch (true) {
    case err instanceof BadRequestError:
      return NextResponse.json({ message: err.message });
    case err instanceof UnauthorizedError:
      return NextResponse.json({ message: err.message });
    case err instanceof ForbiddenError:
      return NextResponse.json({ message: err.message });
    case err instanceof NotFoundError:
      return NextResponse.json({ message: err.message });
    case err instanceof DatabaseError:
      return NextResponse.json({ message: err.message });
    case err instanceof InternalServerError:
      return NextResponse.json({ message: err.message });
    default:
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
  }
};