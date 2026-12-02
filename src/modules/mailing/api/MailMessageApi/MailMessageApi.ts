import { baseApi, type CreateContactAndLeadDto } from '@/app';
import { UrlTemplateUtil, type EntityInfo } from '@/shared';
import { MailMessage } from '../../shared';
import { MailingApiRoutes } from '../MailingApiRoutes';
import type { SendMailMessageDto } from '../dtos';

class MailMessageApi {
  getMailMessage = async ({
    mailboxId,
    messageId,
  }: {
    mailboxId: number;
    messageId: number;
  }): Promise<MailMessage> => {
    const response = await baseApi.get(
      UrlTemplateUtil.toPath(MailingApiRoutes.GET_MAIL_MESSAGE, { mailboxId, messageId })
    );

    return MailMessage.fromDto(response.data);
  };

  getMailMessages = async ({
    mailboxId,
    messageId,
  }: {
    mailboxId: number;
    messageId: number;
  }): Promise<MailMessage[]> => {
    const response = await baseApi.get(
      UrlTemplateUtil.toPath(MailingApiRoutes.GET_MAIL_MESSAGES, { mailboxId, messageId })
    );

    return MailMessage.fromDtos(response.data);
  };

  // mailMessageApi.ts
sendMailMessage = async ({
  mailboxId,
  dto,
  files,
}: {
  mailboxId: number;
  dto: SendMailMessageDto;
  files: File[];
}): Promise<boolean> => {
  const form = new FormData();
  form.append('message', JSON.stringify(dto));

  // use the exact field name your Nest interceptor expects
  for (const f of files ?? []) form.append('files', f, f.name);

  const res = await baseApi.post(
    UrlTemplateUtil.toPath(MailingApiRoutes.SEND_MESSAGE, { mailboxId }),
    form
    // don't set Content-Type manually; axios will add the boundary
  );

  // treat any 2xx as success (covers 200/201/202/204 with empty body)
  return res.status >= 200 && res.status < 300;
};

  createContact = async ({
    mailboxId,
    messageId,
    dto,
  }: {
    mailboxId: number;
    messageId: number;
    dto: CreateContactAndLeadDto;
  }): Promise<EntityInfo> => {
    const response = await baseApi.post(
      UrlTemplateUtil.toPath(MailingApiRoutes.MAIL_CREATE_CONTACT, { mailboxId, messageId }),
      dto
    );

    return response.data;
  };
}

export const mailMessageApi = new MailMessageApi();
