

export const ClSpinner = (
    props: {
        size?: number;
        color?: string;
    }
) => {
    const color = props.color || 'primary';
    // const color = props.color || 'white';
    return (
        <div className="flex items-center justify-center bg-transparent">
            <div className={`h-${props.size || 8} w-${props.size || 8} border-${color} animate-spin rounded-full border-2 border-solid  border-t-transparent`}></div>
        </div>
    );
}