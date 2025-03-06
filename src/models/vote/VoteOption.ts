import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";
import { FileResource, IFileResource } from "../base/FileResource";
import { IVoteOpt, VoteModel } from "./VoteModel";
import _ from "lodash";

export class VoteOption {

    frPhoto?: FileResource;
    voteIdx: string;
    votedByMe?: 'Y' | 'N';
    votedCount = 0;

    //////////
    constructor(
        public attrs: Partial<IVoteOpt> = {},
    ) {
        if (attrs.photo) {
            this.frPhoto = new FileResource(_.clone(attrs.photo));
        }
    }

    //////////

    // get title(): string {
    //     return this.attrs.title;
    // }

    get label(): string {
        return this.attrs.label;
    }

    hasContent(contentType): boolean {
        if (!this.attrs.title) {
            return false;
        }
        // if (contentType === VoteModel.ContentType.text) {
        //     if (!this.attrs.contents) {
        //         return false;
        //     }
        //     if (this.attrs.contents.length < 8) {
        //         return false;
        //     }
        //     return true;
        // }
        if (contentType === VoteModel.ContentType.photo) {
            if (!this.attrs.photo && !this.frPhoto) {
                return false;
            }
        }
        return true;
    }

    //////////

    //////////
} // end of class
