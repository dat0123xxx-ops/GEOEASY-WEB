declare module 'qrcode' {
  const QR: { toDataURL: (text: string, opts: { width: number; margin: number }) => Promise<string> };
  export default QR;
}
