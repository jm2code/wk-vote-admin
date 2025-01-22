import type { NextPage } from "next";
import PagerItem from "./PagerItem";
import { PagerModel } from "./PagerModel";

//////////
const Pagination = (
  props: {
    model: PagerModel;
    onChanged: (pageNo: number) => void;
  }
) => {
  //////////
  const TAG = 'PostProvider';
  //////////

  // console.log(TAG, 'model=', props.model);


  //////////
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    }}>
      <div>
        <div className="text-sm text-text-title-small font-headings-headling-2"
          style={{ opacity: 0.5 }}
        >
          {/* {`Total: ${props.model.count}`} */}
          {`Total: `}
          <span style={{ fontWeight: 'bold' }}>
            {props.model.count.toLocaleString()}
        </span>
        </div>
      </div>
      <div className="max-w-full flex flex-row items-start justify-center gap-[5px] text-left text-sm text-text-title-small font-headings-headling-2 self-stretch">
        <PagerItem type="first"
          disabled={props.model.page === 1}
          onClick={() => {
            if (props.model.page === 1) {
              return;
            }
            props.model.selectPage(1);
            props.onChanged(props.model.page - 1);
          }}
        ></PagerItem>
        <PagerItem type="prev"
          disabled={!props.model.canPrevious()}
          onClick={() => {
            if (!props.model.canPrevious()) {
              return;
            }
            props.model.selectPage(props.model.page - 1);
            props.onChanged(props.model.page - 1);
          }}
        ></PagerItem>
        {
          props.model.pages.map((page, index) => {
            return (
              <PagerItem
                key={page.number}
                type="pageNo"
                pageNo={page.number}
                active={props.model.page === page.number}
                onClick={() => {
                  props.model.selectPage(page.number);
                  props.onChanged(props.model.page - 1);
                }}
              ></PagerItem>
            );
          })
        }
        <PagerItem type="next"
          disabled={!props.model.canNext()}
          onClick={() => {
            if (!props.model.canNext()) {
              return;
            }
            props.model.selectPage(props.model.page + 1);
            props.onChanged(props.model.page - 1);
          }}
        ></PagerItem>
        <PagerItem type="last"
          disabled={props.model.page === props.model.totalPages}
          onClick={() => {
            if (props.model.page === props.model.totalPages) {
              return;
            }
            props.model.selectPage(props.model.totalPages);
            props.onChanged(props.model.page - 1);
          }}
        ></PagerItem>
      </div>
    </div>
  );
};

export default Pagination;

