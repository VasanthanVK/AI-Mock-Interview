import { pgTable, serial, text, varchar,integer,timestamp } from "drizzle-orm/pg-core";

export const MockInterview=pgTable('mockInterview',{
    id:serial('id').primaryKey(),
    jsonMockResp:text('jsonMockResp').notNull(),
    jobPosition:varchar('jsonPosition').notNull(),
     jobDesc:varchar('jsonDesc').notNull(),
      jobExperience:varchar('jsonExperience').notNull(),
       createdBy:varchar('createdBy').notNull(),
        createdAt:varchar('createdAt').notNull(),
        mockId:varchar('mockId').notNull()
})

export const UserAnswer=pgTable('UserAnswer',{
     id:serial('id').primaryKey(),
     mockIdRef:varchar('mockIdRef').notNull(),
     question:varchar('question').notNull(),
     correctAns:text('correctAns').notNull(),
     userAns:text('userAns').notNull(),
     feedback:text('feedback').notNull(),
     rating:varchar('rating').notNull(),
     userEmail:varchar('userEmail').notNull(),
     createdAt:varchar('createdAt').notNull(),


})