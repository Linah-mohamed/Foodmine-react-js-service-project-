import classes from './button.module.css';

export default function Button({
  type = 'button',
  text = 'Submit',
  onClick,
  disabled = false,
  color = 'white',
  backgroundColor = '#e72929',
  fontSize = '1.3rem',
  width = '12rem',
  height = '3.5rem',
}) {
  return (
    <div className={classes.container}>
      <button
        style={{
          color,
          backgroundColor: disabled ? '#ccc' : backgroundColor,
          fontSize,
          width,
          height,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
        }}
        type={type}
        onClick={onClick}
        disabled={disabled}
      >
        {text}
      </button>
    </div>
  );
}
