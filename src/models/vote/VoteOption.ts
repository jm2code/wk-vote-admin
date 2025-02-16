import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";
import { FileResource, IFileResource } from "../base/FileResource";
import { UserModel } from "../users/UserModel";
import { AgeGroupKeys, IAgeGroup } from "./IAgeGroup";
import { IVoteOpt, VoteModel } from "./VoteModel";



export class VoteOption {

    frPhoto?: FileResource;

    //////////
    constructor(
        public attrs: Partial<IVoteOpt> = {},
    ) {
        if (attrs.photo) {
            this.frPhoto = new FileResource(attrs.photo);
        }
    }

    //////////

    get title(): string {
        return this.attrs.title;
    }

    hasContent(contentType): boolean {
        if (contentType === VoteModel.ContentType.text) {
            if (!this.attrs.contents) {
                return false;
            }
            if (this.attrs.contents.length < 8) {
                return false;
            }
            return true;
        }
        if (contentType === VoteModel.ContentType.photo) {
            if (!this.attrs.photo && !this.frPhoto) {
                return false;
            }
            return true;
        }
    }

    //////////

    //////////
} // end of class
