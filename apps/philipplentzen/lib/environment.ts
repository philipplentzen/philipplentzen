// playwright builds with this flag so that screenshots don't depend on the date or the version
export const isEndToEndTest = process.env.NEXT_PUBLIC_IS_E2E === "1";
