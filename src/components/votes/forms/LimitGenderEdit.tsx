import { useVote } from "@/hooks/useVote";
import {
  AgeGroupKey,
  AgeGroupKeys,
  AgeGroupNames,
} from "@/models/vote/IAgeGroup";
import React from "react";
import _ from "lodash";

export const LimitGenderEdit = () => {
  const TAG = "LimitGenderEdit:";
  const { voteModel, setValid } = useVote();

  // console.log(TAG, { voteModel });

  const [values, set_values] = React.useState(
    voteModel.attrs.data.joinCountLimit?.gender || {
      female: 0,
      male: 0,
      total: 0,
    }
  );

  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          'female',
          'male',
        ].map((gender) => (
          <div key={gender} className="relative">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              {gender === 'male' ? '남성' : '여성'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={Number(values[gender])}
              onChange={(e) => {
                const value = Math.max(0, parseInt(e.target.value) || 0);
                voteModel.attrs.data.joinCountLimit.gender[gender] = value;
                voteModel.attrs.data.joinCountLimit.gender.total = 0;
                voteModel.attrs.data.joinCountLimit.gender.total = _.sum(
                  _.values(voteModel.attrs.data.joinCountLimit.gender)
                );
                set_values(_.clone(voteModel.attrs.data.joinCountLimit.gender));
                // props.onChanged();
                console.log(TAG, 'total=', voteModel.attrs.data.joinCountLimit.gender.total);
                setValid('joinCountLimit');
              }}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-black text-center"
              placeholder="0"
            />
          </div>
        ))}
        <div className="relative col-span-1">
          <label className="block text-sm font-medium text-gray-500 mb-1">
            합계
          </label>
          <div className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-center">
            {values.total || 0}
          </div>
        </div>
      </div>
    </div>
  );
};
