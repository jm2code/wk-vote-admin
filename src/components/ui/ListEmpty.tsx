import { ClLoader } from "../spinner/ClLoader"



export default function ListEmpty(
    props: {
        isLoading: boolean
    }
) {
    if (props.isLoading) {
        return (
            <>
                <div className="opacity-30 w-full">
                    <ClLoader />
                </div>
            </>
        )
    }
    return (
        <>
            <div className="flex w-full items-center justify-center py-10">
                <div>
                    조회 결과가 없습니다.
                </div>
            </div>
        </>
    )
}