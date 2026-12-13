type DividerProps = {
  color?: string;
};

export const Divider = ({ color = 'var(--color-white)' }: DividerProps) => {
  return (
    <hr
      style={{
        width: '100%',
        height: '9px',
        borderRadius: '20px',
        border: 'none',
        margin: 0,
        backgroundColor: color,
        flexShrink: 0,
      }}
    />
  );
};
