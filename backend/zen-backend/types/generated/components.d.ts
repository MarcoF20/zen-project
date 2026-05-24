import type { Schema, Struct } from '@strapi/strapi';

export interface TeacherTeacherData extends Struct.ComponentSchema {
  collectionName: 'components_teacher_teacher_data';
  info: {
    displayName: 'teacherData';
  };
  attributes: {
    name: Schema.Attribute.String;
    photo: Schema.Attribute.Media<'images'>;
    role: Schema.Attribute.String;
    specialty: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.CustomField<
        'plugin::multi-select.multi-select',
        ['Pilates', 'Barre', 'Body Building']
      > &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<'[]'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'teacher.teacher-data': TeacherTeacherData;
    }
  }
}
