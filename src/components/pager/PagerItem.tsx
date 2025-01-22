
//////////
const PagerItem = (
  props: {
    type: 'first' | 'prev' | 'next' | 'last' | 'pageNo';
    active?: boolean;
    pageNo?: number;
    onClick: () => void;
    disabled?: boolean;
  }
) => {
  //////////
  const TAG = 'PagerItem';
  //////////

  const icons = {
    first: '/icons/iconchevronsleft.svg',
    prev: '/icons/iconchevronleft.svg',
    next: '/icons/iconchevronright.svg',
    last: '/icons/iconchevronsright.svg',
  }


  const renderIcon = () => {
    const disabledStyle = props.disabled ? `opacity-30` : '';
    return (
      <>
        <img
          className={`w-6 relative h-6 overflow-hidden shrink-0 ${disabledStyle}`}
          alt=""
          src={icons[props.type]}
        />
      </>
    )
  }

  const renderNo = () => {
    const styleClass = props.active ? `bg-primary text-gray-50` : `bg-white text-gray-600`;
    return (
      <>
        <div className={`${styleClass} hover:shadow-4 w-8 rounded-lg  box-border h-8 flex flex-col items-center justify-center p-2.5 border-[1px] border-solid border-bg-light-border`}>
          <div className="relative leading-[20px]">
            {props.pageNo}
          </div>
        </div>
      </>
    )
  }

  //////////
  return (
    <>
      <button
        className=" w-8 rounded-lg bg-white box-border h-8 flex flex-col items-center justify-center p-2.5 border-[1px] border-solid border-bg-light-border"
        onClick={props.onClick}
      >
        {
          props.type !== 'pageNo' ?
            <>
              {renderIcon()}
            </>
            :
            <>
              {renderNo()}
            </>
        }
      </button>
    </>
  );
  //////////
};
//////////
export default PagerItem;
//////////
