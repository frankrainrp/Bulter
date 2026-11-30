import { StyleSheet, Text as NativeText } from 'react-native-web';

export const typefaces = {
  thin: 'AuroraSans, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
  bold: 'AuroraSans, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
  display: 'AuroraDisplay, AuroraSans, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
};

export function BitoText({ style, ...props }) {
  const flat = StyleSheet.flatten(style);
  const weight = flat?.fontWeight;
  const bold = weight === 'bold' || Number(weight) >= 600;
  return (
    <NativeText
      {...props}
      style={[
        style,
        {
          fontFamily: flat?.fontFamily || (bold ? typefaces.bold : typefaces.thin),
          fontWeight: bold ? '600' : '400',
        },
      ]}
    />
  );
}
