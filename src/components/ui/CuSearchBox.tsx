
import Image from "next/image";
import React, { Fragment } from "react";

//////////
export default function CuSearchBox(
    props: {
        readonly searchWord: string;
        readonly placeholder?: string;
        readonly isLoading?: boolean;
        readonly onChanged: (searchWord: string) => void;
    }
) {
    //////////
    const TAG = `CuSearchBox`;
    //////////

    // console.log(TAG, 'searchWord=', props.searchWord);
    const [searchWord, setSearchWord] = React.useState<string>(props.searchWord);
    React.useEffect(() => {
        setSearchWord(props.searchWord);
    }, [props.searchWord])

    const onKeyDown = (e) => {
        if (e.key === "Enter") {
            if (!searchWord) {
                return;
            }
            props.onChanged(searchWord);
        }
    }
    // console.log(TAG, 'searchWord=', props.searchWord, searchWord);

    //////////
    return (
        <>
            <div className="rounded-md self-stretch bg-white flex flex-row items-center justify-start py-2.5 px-3.5 gap-[10px] border-[1px] border-solid border-bg-light-border sm:pt-1.5 sm:pb-1.5 sm:box-border">

                <Image
                    width={18}
                    height={18}
                    src={`/icons/iconsearch.svg`}
                    alt="search"
                    priority
                    className={`${props.isLoading || !searchWord ? 'opacity-20' : 'opacity-95'} w-[18px] relative h-[18px] overflow-hidden shrink-0`}
                />
                <input
                    className="min-w-[300px] [border:none] [outline:none] text-sm bg-[transparent] flex-1 relative leading-[24px] text-text-dark-gray text-left overflow-hidden text-ellipsis whitespace-nowrap sm:text-smi"
                    placeholder={props.placeholder || '검색어를 입력해주세요.'}
                    type="text"
                    value={searchWord}
                    onChange={(e) => {
                        // props.onChanged(e.target.value)
                        setSearchWord(e.target.value);
                        if (!e.target.value) {
                            props.onChanged('');
                            // qp.unset('searchWord');
                            // runQuery();
                        }
                    }}
                    onKeyDown={(e) => onKeyDown(e)}
                />
            </div>
        </>
    )
    //////////
}
//////////