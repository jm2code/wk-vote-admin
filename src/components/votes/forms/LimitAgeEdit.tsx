import { useVote } from "@/hooks/useVote";
import {
  AgeGroupKey,
  AgeGroupKeys,
  AgeGroupNames,
} from "@/models/vote/IAgeGroup";
import React from "react";
import _ from "lodash";

export const LimitAgeEdit = (props: { onChanged: () => void }) => {
  const TAG = "LimitAgeEdit:";
  const { voteModel, setValid } = useVote();

  const [values, set_values] = React.useState(
    voteModel.attrs.data.joinCountLimit?.age || {
      g10: 0,
      g20: 0,
      g30: 0,
      g40: 0,
      g50: 0,
      g60: 0,
      g70: 0,
      total: 0,
    }
  );

  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          AgeGroupKey.g10,
          AgeGroupKey.g20,
          AgeGroupKey.g30,
          AgeGroupKey.g40,
        ].map((age) => (
          <div key={age} className="relative">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              {AgeGroupNames[age]}
            </label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={Number(values[age])}
              onChange={(e) => {
                const value = Math.max(0, parseInt(e.target.value) || 0);
                voteModel.attrs.data.joinCountLimit.age[age] = value;
                voteModel.attrs.data.joinCountLimit.age.total = 0;
                voteModel.attrs.data.joinCountLimit.age.total = _.sum(
                  _.values(voteModel.attrs.data.joinCountLimit.age)
                );
                set_values(_.clone(voteModel.attrs.data.joinCountLimit.age));
                setValid('joinCountLimit');
                props.onChanged();
              }}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-black text-center"
              placeholder="0"
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[AgeGroupKey.g50, AgeGroupKey.g60, AgeGroupKey.g70].map((age) => (
          <div key={age} className="relative col-span-1">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              {AgeGroupNames[age]}
            </label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={Number(values[age])}
              onChange={(e) => {
                const value = Math.max(0, parseInt(e.target.value) || 0);
                voteModel.attrs.data.joinCountLimit.age[age] = value;
                voteModel.attrs.data.joinCountLimit.age.total = 0;
                voteModel.attrs.data.joinCountLimit.age.total = _.sum(
                  _.values(voteModel.attrs.data.joinCountLimit.age)
                );
                set_values(_.clone(voteModel.attrs.data.joinCountLimit.age));
                props.onChanged();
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
