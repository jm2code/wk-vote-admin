

export const ClLoader = (
    props: {
        size?: number;
    }
) => {
    //////////
    const TAG = 'Loader';
    //////////
    const size = props.size || 32;
    // console.log(TAG, 'size=', size);

    //////////
    return (
        <div className="flex flex-col h-[100vh] items-center justify-start bg-transparent w-full opacity-45">
            <div className="flex flex-col h-[50vh] items-center justify-center bg-transparent w-full">
                <div className={`h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent`}></div>
            </div>
        </div>
    );
}