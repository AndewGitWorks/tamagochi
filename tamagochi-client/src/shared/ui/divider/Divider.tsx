type DividerProps = {
  height?: string;
  color?: string;
};

export const Divider = ({ height = '9px', color = 'var(--color-white)' }: DividerProps) => {
  return (
    <hr
      style={{
        width: '100%',
        height: height,
        borderRadius: '20px',
        border: 'none',
        margin: 0,
        backgroundColor: color,
        flexShrink: 0,
      }}
    />
  );
};
