import { ColumnHeader } from "@/models/ui/ColumnHeader";
import { UserModel } from "@/models/users/UserModel";

export default class TableConfig {

    static readonly UserList = [
        new ColumnHeader('nickname', UserModel.Label.authType, 'none'),
        new ColumnHeader('authType', UserModel.Label.authType, 'none'),
        new ColumnHeader('gender', UserModel.Label.gender, 'none'),
        new ColumnHeader('birthYear', UserModel.Label.birthYear, 'none'),
        new ColumnHeader('voteCreateCount', UserModel.Label.voteCreateCount, 'none'),        
        new ColumnHeader('createdTs', UserModel.Label.createdTs, 'order_desc'),
        new ColumnHeader('updatedTs', UserModel.Label.updatedTs, 'none'),
    ];


}


