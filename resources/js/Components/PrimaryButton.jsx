export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center justify-center rounded-xl border border-transparent bg-[#2e0854] px-5 py-2.5 text-sm font-bold text-white transition duration-150 ease-in-out hover:bg-[#3b0764] focus:bg-[#3b0764] focus:outline-none focus:ring-2 focus:ring-[#ffc107] focus:ring-offset-2 active:scale-[0.99] shadow-md shadow-[#2e0854]/20 ${
                    disabled && 'opacity-50 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
